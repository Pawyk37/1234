import { eq, and } from "drizzle-orm";
import { db } from "./db";
import { type User, type InsertUser, type Record, type InsertRecord, users, records } from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Record methods
  getRecordsByUserId(userId: string): Promise<Record[]>;
  getRecord(id: string, userId: string): Promise<Record | undefined>;
  createRecord(record: InsertRecord): Promise<Record>;
  updateRecord(id: string, userId: string, updates: Partial<InsertRecord>): Promise<Record | undefined>;
  deleteRecord(id: string, userId: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Record methods
  async getRecordsByUserId(userId: string): Promise<Record[]> {
    return db.select().from(records).where(eq(records.userId, userId));
  }

  async getRecord(id: string, userId: string): Promise<Record | undefined> {
    const [record] = await db
      .select()
      .from(records)
      .where(and(eq(records.id, id), eq(records.userId, userId)))
      .limit(1);
    return record;
  }

  async createRecord(record: InsertRecord): Promise<Record> {
    const [newRecord] = await db.insert(records).values(record).returning();
    return newRecord;
  }

  async updateRecord(
    id: string,
    userId: string,
    updates: Partial<InsertRecord>
  ): Promise<Record | undefined> {
    const [updated] = await db
      .update(records)
      .set(updates)
      .where(and(eq(records.id, id), eq(records.userId, userId)))
      .returning();
    return updated;
  }

  async deleteRecord(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(records)
      .where(and(eq(records.id, id), eq(records.userId, userId)))
      .returning();
    return result.length > 0;
  }
}

export const storage = new DbStorage();
