# Professional E-Commerce Backend

A robust, production-ready REST API built with **Spring Boot 3.2** and **Java 17**. This backend powers the Full Stack E-Commerce application, providing features like secure authentication, stripe payments, advanced search, and order management.

## 🚀 Tech Stack

- **Core:** Java 17, Spring Boot 3.2
- **Database:** PostgreSQL (Primary), Redis (Caching)
- **Security:** Spring Security 6, JWT (JSON Web Tokens)
- **Payments:** Stripe API
- **Migrations:** Flyway
- **Documentation:** OpenApi 3 (Swagger UI)
- **Build Tool:** Maven

## ✨ Key Features

- **Authentication & Authorization**
    - User Registration & Login (JWT)
    - Role-based Access Control (ADMIN, USER)
    - Secure Password Hashing (BCrypt)
- **Product Management**
    - CRUD Operations for Products & Categories
    - **Advanced Search:** Filter by Price, Name, Category (Specification API)
    - Image URL handling
- **Order Processing**
    - Place Orders with Atomic Stock Update
    - **Stripe Integration:** Secure Payment Intents
    - **Email Notifications:** Automatic order confirmation emails
- **Infrastructure**
    - **Audit Logging:** Auto-track `createdAt`, `updatedAt`, `createdBy`
    - **Global Error Handling:** Consistent `ProblemDetails` JSON responses
    - **Caching:** Redis implementation for high-performance data retrieval

## 🛠️ Prerequisites

Ensure you have the following installed:
- [Java 17 SDK](https://www.oracle.com/java/technologies/downloads/#java17)
- [Docker](https://www.docker.com/) (for Postgres & Redis)
- [Maven](https://maven.apache.org/)

## ⚙️ Configuration

The application requires several environment variables for security and integrations. You can set these in your IDE run configuration or a `.env` file if using Docker.

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | Database Host | `localhost` (default) |
| `MAIL_USERNAME` | SMTP Email | `user@gmail.com` |
| `MAIL_PASSWORD` | App Password | `xxxx-xxxx-xxxx-xxxx` |
| `STRIPE_API_KEY` | Stripe Secret | `sk_test_51Mz...` |

## 🏃‍♂️ How to Run

### 1. Start Infrastructure (Database & Redis)
Use the provided `compose.yaml` in the root directory:
```bash
docker-compose up -d
```

### 2. Run the Application
```bash
mvn spring-boot:run
```
The server will start on `http://localhost:8080`.

### 3. API Documentation
Once running, explore the full API documentation at:
- **Swagger UI:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- **OpenAPI JSON:** [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

## 🧪 Testing

Run unit and integration tests:
```bash
mvn test
```

## 📂 Project Structure

```
com.example.ecommerce
├── config/             # Security, Redis, Audit configs
├── controller/         # REST Controllers
├── dto/                # Data Transfer Objects
├── entity/             # JPA Entities
├── exception/          # Global Exception Handling
├── repository/         # Data Access Layers
├── security/           # JWT & Auth Filters
└── service/            # Business Logic (Email, Order, Stripe)
```
