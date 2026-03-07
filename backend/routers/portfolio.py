from fastapi import APIRouter
from models.schemas import PortfolioItem

router = APIRouter()

PORTFOLIO: list[PortfolioItem] = [
    PortfolioItem(
        id=1,
        title="Luxury Villa - Night Render",
        tag="Exterior Design - 3D Visualization",
        category="exterior",
        image="/images/exterior-night.jpg",
    ),
    PortfolioItem(
        id=2,
        title="Luxury Master Bedroom",
        tag="Interior Design - 3D Render",
        category="interior",
        image="/images/interior-bedroom.jpg",
    ),
    PortfolioItem(
        id=3,
        title="Residential Elevation",
        tag="Exterior Design - 3D Visualization",
        category="exterior",
        image="/images/exterior-day.jpg",
    ),
    PortfolioItem(
        id=4,
        title="Outdoor Lounge and Fire Pit",
        tag="Exterior - Lighting Design",
        category="outdoor",
        image="/images/outdoor-lounge.jpg",
    ),
    PortfolioItem(
        id=5,
        title="Modern Residential - Sunset",
        tag="Exterior Design - 3D Visualization",
        category="exterior",
        image="/images/exterior-sunset.png",
    ),
    PortfolioItem(
        id=6,
        title="Tribeca Apartment Lounge",
        tag="Interior Design - 3D Render",
        category="interior",
        image="/images/tid.jpg",
    ),
    PortfolioItem(
        id=7,
        title="Tribeca Apartment Bedroom",
        tag="Interior Design - 3D Render",
        category="interior",
        image="/images/tid2.jpg",
    ),
    PortfolioItem(
        id=8,
        title="Tribeca Apartment Lounge Detail",
        tag="Interior Design - 3D Render",
        category="interior",
        image="/images/tidl.jpg",
    ),
    PortfolioItem(
        id=9,
        title="Tribeca Apartment Interior",
        tag="Interior Design - 3D Render",
        category="interior",
        image="/images/tidl1.jpg",
    ),
    PortfolioItem(
        id=10,
        title="Ground Plus 4 Commercial Building - Zamzama DHA",
        tag="Exterior Design - Construction - 3D Visualization",
        category="Design & build",
        image="/images/r4.jpg",
    ),
]


@router.get("/portfolio", response_model=list[PortfolioItem])
async def get_portfolio(category: str | None = None):
    if not category or category == "all":
        return PORTFOLIO

    normalized = category.strip().lower()
    return [p for p in PORTFOLIO if p.category.strip().lower() == normalized]
