from pydantic import BaseModel, EmailStr
from typing import Optional

class ContactRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str

class ContactResponse(BaseModel):
    success: bool
    message: str

class PortfolioItem(BaseModel):
    id: int
    title: str
    tag: str
    category: str
    image: str
    description: Optional[str] = None

class Service(BaseModel):
    id: int
    number: str
    icon: str
    title: str
    description: str
    tags: list[str]
    featured: bool = False
