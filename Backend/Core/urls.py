"""
Core URL Configuration - API Gateway

GraphQL is served by the FastAPI app (Newsfeed/main.py) at POST /graphql.
"""
from django.urls import path
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def api_root(request):
    """API Gateway root endpoint."""
    return Response({
        "message": "Newsfeed API Gateway",
        "version": "1.0.0",
        "graphql": "POST /graphql (via FastAPI)",
    })


urlpatterns = [
    path("", api_root, name="api-root"),
]