import loadDatabase from './database-connection';
import sql from '@moped/sql';
import { json } from 'body-parser';
import cuid from 'cuid';

const query = loadDatabase({
  Users: sql
  `
    CREATE TABLE Users (
      username TEXT NOT NULL PRIMARY KEY,
      password TEXT NOT NULL
    )
  `,
  Posts: sql
  `
    CREATE TABLE Posts (
      id BIGSERIAL NOT NULL PRIMARY KEY,
      authorUsername TEXT NOT NULL,
      body TEXT NOT NULL
    )
  `,
  RateLimitState: sql
  `
    CREATE TABLE RateLimitState (
      id TEXT NOT NULL PRIMARY KEY,
      state TEXT NOT NULL )
  `,
  Tokens: sql
  `
    CREATE TABLE Tokens (
      id TEXT NOT NULL PRIMARY KEY,
      token TEXT NOT NULL )
  `,
});

export const users = {
  async get(username) {
    const results = await query(sql
      `SELECT * FROM Users WHERE username = ${username}`,
    );
    return results[0];
  },
  async create(username, password) {
    await query(sql
      `
        INSERT INTO Users (username, password)
          VALUES (${username}, ${password})
      `,
    );
  },
  async updatePassword(username, password) {
    
    await query(sql
      `
        UPDATE Users
          SET password = ${password}
          WHERE username = ${username}

      `,
    );
  },
};

export const posts = {
  async list() {
    const results = await query(sql
      `
      SELECT * FROM Posts
      `);
    return results;
  },
  async create(authorUsername, body) {
    await query(sql
      `
        INSERT INTO Posts (body, authorUsername)
          VALUES (${body}, ${authorUsername})
      `,
    );
  },
};

export const rateLimit = perfix =>({
  async save (id, State) {
    if (await this.load(id)) {
      const rows = await query(sql`
      UPDATE RateLimitState
      SET state=${JSON.stringify(State)}
      WHERE id=${perfix + ':' + id} 
    `);
    } else {
      await query(sql`
      INSERT INTO RateLimitState (id, state)
      VALUES (${perfix + ':' + id}, ${JSON.stringify(State)});
    `);
    }
  },

  async load  (id) {
    const results = await query(sql`
      SELECT state FROM RateLimitState WHERE id=${perfix + ':' + id}
    `);
    if (results.length) {
      return JSON.parse(results[0].state);
    } else {
      return null;
    }
  },
   async remove (id)  {
    await query(sql`
      DELETE FROM RateLimitState WHERE id=${perfix + ':' + id}
    `);
  },
});

export const tokens = {
  async save (token) {
    const id = cuid();
      await query(sql`
      INSERT INTO Tokens (id, token)
      VALUES (${id}, ${JSON.stringify(token)});
      `,
    ); 
    return id;
  },

  async load  (id) {
    const results = await query(sql`
      SELECT token FROM Tokens WHERE id=${id}
    `,);
    if (results.length) {
      return JSON.parse(results[0].token);
    } else {
      return null;
    }
  },
  async update(tokenID, token){
    await query(sql`
      UPDATE Tokens
      SET token=${JSON.stringify(token)}
      WHERE id=${tokenID} 
    `,);
  },
   async remove (tokenID)  {
    await query(sql`
      DELETE FROM Tokens WHERE id=${tokenID}
    `,);
  },
};