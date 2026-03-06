from fastapi import APIRouter
from models.schemas import PortfolioItem

router = APIRouter()

PORTFOLIO: list[PortfolioItem] = [
    PortfolioItem(id=1, title="Luxury Villa — Night Render",    tag="Exterior Design · 3D Visualization", category="exterior", image="/images/exterior-night.jpg"),
    PortfolioItem(id=2, title="Luxury Master Bedroom",          tag="Interior Design · 3D Render",        category="interior", image="/images/interior-bedroom.jpg"),
    PortfolioItem(id=3, title="Residential Elevation",          tag="Exterior Design · 3D Visualization", category="exterior", image="/images/exterior-day.jpg"),
    PortfolioItem(id=4, title="Outdoor Lounge & Fire Pit",      tag="Exterior · Lighting Design",         category="outdoor",  image="/images/outdoor-lounge.jpg"),
    PortfolioItem(id=5, title="Modern Residential — Sunset",    tag="Exterior Design · 3D Visualization", category="exterior", image="/images/exterior-sunset.png"),
]

@router.get("/portfolio", response_model=list[PortfolioItem])
async def get_portfolio(category: str | None = None):
    if category and category != "all":
        return [p for p in PORTFOLIO if p.category == category]
    return PORTFOLIO
