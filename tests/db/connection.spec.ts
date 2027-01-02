
import { test, expect } from '../../src/fixtures/dbFixtures.js';

test('Verify MySQL database connectivity', { tag: ['@smoke', '@db'] }, async ({ dbHelper }) => {
    const rows = await dbHelper.query('SELECT 1 AS connected');
    expect(rows[0].connected).toBe(1);
});

test('Verify connected database and user', { tag: ['@smoke', '@db'] }, async ({ dbHelper }) => {
    const rows = await dbHelper.query('SELECT DATABASE() AS db_name, CURRENT_USER() AS db_user');
    expect(rows[0].db_name).toBe('automation_db');
    expect(rows[0].db_user).toBe('qa_user@localhost');
});

test('Verify existing customer details', { tag: ['@regression', '@db'] }, async ({ dbHelper }) => {
    const rows = await dbHelper.query('SELECT * FROM customers WHERE email = ?', ['john@example.com']);
    expect(rows).toHaveLength(1);

    expect(rows[0]).toMatchObject({
        first_name: 'John',
        last_name: 'Smith',
        email: 'john@example.com',
        status: 'Active'
    });
});

test('Verify nonexistent customer returns no records', { tag: ['@regression', '@db', '@negative'] }, async ({ dbHelper }) => {
    const rows = await dbHelper.query('SELECT * FROM customers WHERE email = ?', ['nonexistent-db-customer@example.invalid']);

    expect(rows).toHaveLength(0);
});