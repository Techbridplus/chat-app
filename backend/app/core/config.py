from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    project_name: str
    version: str
    debug: bool

    
    postgres_user: str
    postgres_password: str
    postgres_host: str
    postgres_port: str
    postgres_db: str

    @property
    def DATABASE_URL(self) -> str:
        return f"postgresql+asyncpg://{self.postgres_user}:{self.postgres_password}@{self.postgres_host}:{self.postgres_port}/{self.postgres_db}"
    
    redis_host: str
    redis_port: int
    redis_db: int

    @property
    def REDIS_URL(self) -> str:
        return f"redis://{self.redis_host}:{self.redis_port}/{self.redis_db}"
    
    secret_key: str
    algorithm: str
    access_token_expire_minutes: int

    allow_origins: list[str] = ["http://127.0.0.1:5500","http://localhost:5500","http://localhost:8000","http://127.0.0.1:8000","http://localhost:5173"]

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()