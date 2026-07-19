import os
import sys

# Set path and Django settings *before* any Django imports or setup
_BACKEND_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if _BACKEND_ROOT not in sys.path:
    sys.path.insert(0, _BACKEND_ROOT)
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "Core.settings")

import django
django.setup()

import asyncio
import json

import strawberry
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from Newsfeed.schema import Query, Mutation

# Create FastAPI app
app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create GraphQL schema
schema = strawberry.Schema(query=Query, mutation=Mutation)


def _execute_sync(body: dict) -> dict:
    query = body.get("query") or ""
    variables = body.get("variables") or {}
    operation_name = body.get("operationName")
    result = schema.execute_sync(
        query,
        variable_values=variables,
        operation_name=operation_name,
    )
    response = {}
    if result.data is not None:
        response["data"] = result.data
    if result.errors:
        response["errors"] = [err.formatted for err in result.errors]
    return response


@app.post("/graphql")
async def graphql_post(request: Request):
    try:
        body = await request.json()
    except json.JSONDecodeError:
        return JSONResponse(
            status_code=400,
            content={"errors": [{"message": "Invalid JSON body"}]},
        )
    response = await asyncio.to_thread(_execute_sync, body)
    return JSONResponse(content=response)


@app.get("/graphql")
async def graphql_get(request: Request):
    query = request.query_params.get("query") or ""
    variables_str = request.query_params.get("variables") or "{}"
    try:
        variables = json.loads(variables_str)
    except json.JSONDecodeError:
        variables = {}
    if not query.strip():
        return JSONResponse(
            content={"message": "Newsfeed GraphQL API", "endpoint": "POST /graphql"},
        )
    response = await asyncio.to_thread(
        _execute_sync,
        {"query": query, "variables": variables},
    )
    return JSONResponse(content=response)

@app.on_event("startup")
async def startup():
    from asgiref.sync import sync_to_async
    from django.db import connection

    await sync_to_async(connection.ensure_connection)()
    print("Database connection ready")

@app.get("/")
def read_root():
    return {"message": "Newsfeed API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
