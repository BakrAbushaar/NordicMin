.PHONY: help install dev build serve clean docker-dev docker-prod docker-logs docker-stop docker-clean

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(BLUE)Nordic Minimalism - Available Commands$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-15s$(NC) %s\n", $$1, $$2}'

install: ## Install dependencies
	@echo "$(BLUE)Installing dependencies...$(NC)"
	npm install

dev: ## Start development server
	@echo "$(BLUE)Starting development server...$(NC)"
	npm run dev

build: ## Build for production
	@echo "$(BLUE)Building for production...$(NC)"
	npm run build

serve: build ## Preview production build
	@echo "$(BLUE)Serving production build...$(NC)"
	npm run serve

clean: ## Clean build directory
	@echo "$(BLUE)Cleaning build directory...$(NC)"
	npm run clean

docker-dev: ## Run development server in Docker
	@echo "$(BLUE)Starting development server in Docker...$(NC)"
	docker-compose --profile dev up --build

docker-prod: ## Run production server in Docker
	@echo "$(BLUE)Starting production server in Docker...$(NC)"
	docker-compose --profile prod up --build -d

docker-logs: ## View Docker logs
	@docker-compose logs -f

docker-stop: ## Stop Docker containers
	@echo "$(BLUE)Stopping Docker containers...$(NC)"
	docker-compose --profile dev --profile prod down

docker-clean: docker-stop ## Remove Docker containers and images
	@echo "$(BLUE)Removing Docker containers and images...$(NC)"
	docker-compose --profile dev --profile prod down -v --rmi all

lint: ## Run linters (placeholder)
	@echo "$(BLUE)Linting code...$(NC)"
	@echo "No linters configured yet"

test: ## Run tests (placeholder)
	@echo "$(BLUE)Running tests...$(NC)"
	@echo "No tests configured yet"

