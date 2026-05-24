import { config } from "../config.js";
import type { PortfolioRepository } from "../domain/repository.js";
import { MemoryPortfolioRepository } from "./memory-repository.js";
import { MongoPortfolioRepository } from "./mongodb/mongo-repository.js";

let repository: PortfolioRepository | null = null;

export function getRepository(): PortfolioRepository {
  if (!repository) {
    repository = config.mongoUri
      ? new MongoPortfolioRepository()
      : new MemoryPortfolioRepository();
  }
  return repository;
}

export function resetRepositoryForTests(): void {
  repository = new MemoryPortfolioRepository();
}
