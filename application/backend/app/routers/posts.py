# =============================================================
# app/routers/posts.py
# GatorMart - Posts Router
# Handles marketplace listing creation and retrieval
# Author: Guiran Liu (Backend Lead)
# Team 3 - CSC648/848 Spring 2026
# =============================================================

from fastapi import APIRouter, HTTPException, Header
from pydantic import BaseModel
from typing import Optional
import jwt
from app.config.db import get_connection

# Create router with /api/posts prefix for all post endpoints
router = APIRouter(prefix="/api/posts", tags=["posts"])
SECRET_KEY = "CHANGE_ME"

# =============================================================
# Helper: Verify User Identity from JWT Token
# Extracts and decodes the Bearer token from request header
# Returns the decoded payload (contains user_id and email)
# Raises 401 error if token is missing or invalid
# =============================================================

def get_current_user(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return payload
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

# ── Request Model ────────────────────────────────────────────
class CreatePostRequest(BaseModel):
    category_id: int
    item_title: str
    item_description: str
    item_price: float
    item_condition: Optional[str] = "Good"
    image_url: Optional[str] = None

# =============================================================
# POST /api/posts - Create a New Listing
# Requires authentication (Bearer token in header)
# Automatically assigns the logged-in user as the seller
# Returns the new post_id on success
# =============================================================

@router.post("/")
def create_post(req: CreatePostRequest, authorization: str = Header(None)):
    user = get_current_user(authorization)
    
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                """INSERT INTO posts 
                   (category_id, seller_user_id, item_title, item_description,
                    item_price, item_condition, post_status, image_url)
                   VALUES (%s, %s, %s, %s, %s, %s, 'active', %s)""",
                (req.category_id, user["user_id"], req.item_title,
                 req.item_description, req.item_price, req.item_condition,
                 req.image_url)
            )
            conn.commit()
            post_id = cursor.lastrowid
        return {"success": True, "post_id": post_id}
    finally:
        conn.close()

# =============================================================
# GET /api/posts/{post_id} - Get Post Detail
# No authentication required (public endpoint)
# Returns full post info including category name,
# seller display name, and seller SFSU email
# Displaying seller email is an SFSU-specific feature (M2 req 14.1)
# =============================================================

@router.get("/{post_id}")
def get_post(post_id: int):
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("""
                SELECT p.*, c.category_name,
                       u.display_name AS seller_name,
                       u.sfsu_email   AS seller_email
                FROM posts p
                JOIN categories c ON p.category_id = c.category_id
                LEFT JOIN users u  ON p.seller_user_id = u.user_id
                WHERE p.post_id = %s
            """, (post_id,))
            post = cursor.fetchone()
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")
        return post
    finally:
        conn.close()