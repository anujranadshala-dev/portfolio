from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, HttpUrl
from pydantic.alias_generators import to_camel


class ApiModel(BaseModel):
    """snake_case in Python, camelCase in JSON."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class SocialLink(ApiModel):
    label: str
    url: HttpUrl
    icon: str


class Profile(ApiModel):
    name: str
    title: str
    tagline: str
    location: str
    email: EmailStr
    summary: list[str]
    years_of_experience: int
    resume_url: str | None = None
    socials: list[SocialLink] = []


class Skill(ApiModel):
    name: str
    level: Literal["expert", "proficient", "familiar", "learning"]


class SkillGroup(ApiModel):
    category: str
    items: list[Skill]


class Experience(ApiModel):
    company: str
    role: str
    start: str
    end: str | None = None  # None means "Present"
    location: str | None = None
    highlights: list[str]
    tech: list[str] = []


class Project(ApiModel):
    title: str
    description: str
    tech: list[str]
    repo_url: HttpUrl | None = None
    live_url: HttpUrl | None = None
    console_url: HttpUrl | None = None
    docs_url: HttpUrl | None = None
    featured: bool = False


class Education(ApiModel):
    degree: str
    school: str
    start: str
    end: str


class Portfolio(ApiModel):
    profile: Profile
    skills: list[SkillGroup]
    experience: list[Experience]
    projects: list[Project]
    education: list[Education] = []


class ContactMessage(ApiModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(default="", max_length=150)
    message: str = Field(min_length=10, max_length=5000)
    # Honeypot: hidden in the UI, real users leave it empty; bots fill it in.
    website: str = Field(default="", max_length=200)


class ContactResponse(ApiModel):
    ok: bool
    detail: str
