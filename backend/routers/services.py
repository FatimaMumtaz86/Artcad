from fastapi import APIRouter
from models.schemas import Service

router = APIRouter()

SERVICES: list[Service] = [
    Service(id=1, number='01', icon='home', title='Interior Design', description='Full interior solutions - space planning, mood boards, material selection, and 3D renders.', tags=['Residential', 'Commercial', '3D Renders'], featured=True),
    Service(id=2, number='02', icon='building-2', title='Exterior Design', description='Striking facades, compound walls, and outdoor spaces with modern aesthetics.', tags=['Facades', 'Elevations', 'Landscaping']),
    Service(id=3, number='03', icon='ruler', title='Floor Plan & Space Planning', description='Optimized layouts for flow, function, and flexibility in 2D and 3D.', tags=['CAD', '2D/3D Plans']),
    Service(id=4, number='04', icon='paintbrush-2', title='3D Visualization & Rendering', description='Photorealistic renders using Lumion, Enscape, D5 Render, and V-Ray.', tags=['V-Ray', 'Lumion', 'D5', 'Enscape']),
    Service(id=5, number='05', icon='clapperboard', title='Animation & Walkthroughs', description='Cinematic 3D architectural animations for presentations and marketing.', tags=['Walkthrough', 'Animation', 'Video']),
    Service(id=6, number='06', icon='pencil-ruler', title='CAD Drafting', description='Professional construction drawings, sections, details, and blueprints.', tags=['AutoCAD', 'Revit', 'Docs']),
    Service(id=7, number='07', icon='hard-hat', title='Construction Contracting', description="We don't just design - we build. Residential and commercial projects from foundation to finish.", tags=['Residential', 'Commercial', 'Renovation']),
    Service(id=8, number='08', icon='swatch-book', title='Graphic Design', description='Brand identities, logos, marketing materials, and digital content.', tags=['Branding', 'Print', 'Digital']),
]


@router.get('/services', response_model=list[Service])
async def get_services():
    return SERVICES
