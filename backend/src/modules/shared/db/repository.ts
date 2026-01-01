import { db } from "./sqlite";

export abstract class Repository {
  protected db = db;
}
