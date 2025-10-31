import { type Conversion, type InsertConversion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getConversion(id: string): Promise<Conversion | undefined>;
  createConversion(conversion: InsertConversion): Promise<Conversion>;
  getAllConversions(): Promise<Conversion[]>;
}

export class MemStorage implements IStorage {
  private conversions: Map<string, Conversion>;

  constructor() {
    this.conversions = new Map();
  }

  async getConversion(id: string): Promise<Conversion | undefined> {
    return this.conversions.get(id);
  }

  async createConversion(insertConversion: InsertConversion): Promise<Conversion> {
    const id = randomUUID();
    const conversion: Conversion = { 
      ...insertConversion, 
      id,
      createdAt: new Date()
    };
    this.conversions.set(id, conversion);
    return conversion;
  }

  async getAllConversions(): Promise<Conversion[]> {
    return Array.from(this.conversions.values());
  }
}

export const storage = new MemStorage();
