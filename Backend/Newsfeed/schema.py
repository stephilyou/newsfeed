# Newsfeed Server Using Strawberry GraphQL + Django ORM

import typing
from datetime import datetime

import strawberry
from strawberry.types import Info
from django.db import transaction

from .models import Post, Like

@strawberry.type
class Posts:
    id: int
    title: str
    content: str
    author: str
    createdAt: str
    liked: bool

@strawberry.type
class FeedPage:
    posts: typing.List[Posts]
    nextCursor: typing.Optional[str]

def get_feed(info: Info, cursor: typing.Optional[str] = None, limit: int = 5) -> typing.Optional[FeedPage]:
    qs = Post.objects.all().order_by("-createdAt")
    if cursor is not None:
        qs = qs.filter(createdAt__lt=cursor)
    rows = list(qs[: limit + 1])
    posts = rows[:limit]
    next_cursor = str(posts[-1].createdAt) if posts and len(rows) > limit else None
    return FeedPage(
        posts=[Posts(id=p.id, title=p.title, content=p.content, author=p.author, createdAt=p.createdAt, liked=p.liked) for p in posts],
        nextCursor=next_cursor,
    )

def get_post(info: Info, postID: strawberry.ID) -> typing.Optional[Posts]:
    post = Post.objects.filter(pk=int(postID)).first()
    if post is None:
        return None
    return Posts(
        id=post.id,
        title=post.title,
        content=post.content,
        author=post.author,
        createdAt=post.createdAt,
        liked=post.liked,
    )

def create_post(info: Info, title: str, content: str, author: str) -> Posts:
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    post = Post.objects.create(
        title=title,
        content=content,
        author=author,
        createdAt=now_str,
        liked=False,
    )
    return Posts(
        id=post.id,
        title=post.title,
        content=post.content,
        author=post.author,
        createdAt=post.createdAt,
        liked=post.liked,
    )

def update_post(info: Info, postID: strawberry.ID, title: typing.Optional[str] = None, content: typing.Optional[str] = None) -> typing.Optional[Posts]:
    post = Post.objects.filter(pk=int(postID)).first()
    if post is None:
        return None
    if title is not None:
        post.title = title
    if content is not None:
        post.content = content
    post.save()
    return Posts(
        id=post.id,
        title=post.title,
        content=post.content,
        author=post.author,
        createdAt=post.createdAt,
        liked=post.liked,
    )

def delete_post(info: Info, postID: strawberry.ID) -> bool:
    Post.objects.filter(pk=int(postID)).delete()
    return True

def toggle_like_post(info: Info, postID: strawberry.ID, sessionID: str) -> typing.Optional[Posts]:
    with transaction.atomic():
        post = Post.objects.filter(pk=int(postID)).first()
        if post is None:
            return None
        like = Like.objects.filter(post=post, sessionID=sessionID).first()
        if like is not None:
            like.delete()
            post.liked = False
            post.save(update_fields=["liked"])
        else:
            Like.objects.create(post=post, sessionID=sessionID)
            post.liked = True
            post.save(update_fields=["liked"])
        return Posts(
            id=post.id,
            title=post.title,
            content=post.content,
            author=post.author,
            createdAt=post.createdAt,
            liked=post.liked,
        )
        

@strawberry.type
class Query:
    feed: typing.Optional[FeedPage] = strawberry.field(resolver=get_feed)
    post: typing.Optional[Posts] = strawberry.field(resolver=get_post)

@strawberry.type
class Mutation:
    createPost: Posts = strawberry.field(resolver=create_post)
    updatePost: typing.Optional[Posts] = strawberry.field(resolver=update_post)
    deletePost: bool = strawberry.field(resolver=delete_post)
    toggleLikePost: typing.Optional[Posts] = strawberry.field(resolver=toggle_like_post)
