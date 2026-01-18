# 🛒 E-Commerce Platform

A modern, full-stack e-commerce solution built with **Spring Boot** (Backend) and **Angular 18** (Frontend), containerized with **Docker**.

---

## 🚀 Tech Stack

### **Backend**
*   **Java 17**
*   **Spring Boot 3.2.1**
    *   Spring Data JPA (PostgreSQL)
    *   Spring Security (JWT Auth)
    *   Spring Web (REST API)
    *   Lombok (Boilerplate reduction)
*   **Database:** PostgreSQL 16
*   **Build Tool:** Maven

### **Frontend**
*   **Framework:** Angular 18
*   **Styling:** TailwindCSS 3.4
*   **Routing:** Angular Router
*   **HTTP Client:** Angular HttpClient

### **DevOps**
*   **Docker & Docker Compose** (Containerization)

---

## 🛠️ Project Structure

```bash
ecommerce-Docker/
├── ecommerce-backend/       # Spring Boot Backend Source Code
├── ecommerce-angular18/     # Angular Frontend Source Code
├── compose.yaml             # Docker Compose Configuration
└── README.md                # Project Documentation
```

---

## ✅ Prerequisites

Ensure you have the following installed:
*   [Java 17 JDK](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html)
*   [Node.js (LTS)](https://nodejs.org/) & npm
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/)
*   [Postman](https://www.postman.com/) (for API testing)

---

## 🏃‍♂️ Getting Started

### 1. Database Setup (Docker)
The project uses PostgreSQL. You can run it easily via Docker Compose.

```bash
# In the root folder (where compose.yaml is)
docker-compose up -d
```
*   **Host:** `localhost`
*   **Port:** `5432`
*   **Default User:** `postgres`
*   **Default Password:** `root`
*   **Database:** `ecommerce`

### 2. Backend Setup
Navigate to the backend directory:
```bash
cd ecommerce-backend
```

Run the application:
```bash
# Using Maven Wrapper (Windows)
./mvnw spring-boot:run
```
*   **Server URL:** `http://localhost:8080`
*   **Swagger/OpenAPI:** `http://localhost:8080/swagger-ui.html` 

### 3. Frontend Setup
Navigate to the frontend directory:
```bash
cd ecommerce-angular18
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm start
```
*   **Client URL:** `http://localhost:4200`

---

## 🔌 API Endpoints

### **Authentication** (`/api/auth`)
| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Register a new user | `{ "fullName": "...", "email": "...", "password": "...", "role": "USER/ADMIN" }` |
| `POST` | `/login` | Login user | `{ "email": "...", "password": "..." }` |

### **Products** (`/api/products`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Get all products (paginated) | No |
| `GET` | `/{id}` | Get product by ID | No |
| `GET` | `/featured` | Get featured products | No |
| `POST` | `/` | Create a new product | Yes (Admin) |
| `DELETE` | `/{id}` | Delete a product | Yes (Admin) |

### **Orders** (`/api/orders`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/` | Place a new order | Yes |
| `GET` | `/my` | Get current user's orders | Yes |

### **Categories** (`/api/categories`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Get all categories | No |
| `POST` | `/` | Create a category | Yes (Admin) |

### **Admin** (`/api/admin`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | Get all users | Yes (Admin) |
| `PUT` | `/users/{id}/role` | Update user role | Yes (Admin) |
| `GET` | `/orders` | Get all orders | Yes (Admin) |

---

## 🐳 Docker Deployment (Full Stack)
To run the entire application (DB + Backend + Frontend) using Docker:

1.  **Build Images:**
    ```bash
    docker-compose build
    ```
2.  **Run Containers:**
    ```bash
    docker-compose up -d
    ```

---

## 🧪 Testing

### **Postman Configuration**
1.  **Headers:**
    *   Content-Type: `application/json`
2.  **Authorization:**
    *   For protected endpoints, use **Bearer Token** and paste the JWT received from `/login`.

---

## 📝 License
This project is for educational purposes.