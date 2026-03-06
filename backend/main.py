from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import contact, portfolio, services

app = FastAPI(
    title="Artcad API",
    description="Backend API for Artcad Design & Build website",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://*.vercel.app", "https://www.artcad.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(contact.router,   prefix="/api")
app.include_router(portfolio.router, prefix="/api")
app.include_router(services.router,  prefix="/api")

@app.get("/")
def root():
    return {"status": "Artcad API running", "version": "1.0.0"}

@app.get("/health")
def health():
    return {"status": "ok"}
