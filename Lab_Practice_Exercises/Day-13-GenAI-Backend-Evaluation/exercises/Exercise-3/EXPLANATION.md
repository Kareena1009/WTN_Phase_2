# Exercise 3: Generate Sample SQL Queries and Verify Correctness

## Human Verification Findings
1. **NULL Handling**: GenAI's initial `AVG(marks)` query ignores NULLs, which is standard SQL, so we ensured `marks` is `NOT NULL` in DDL or wrapped with `COALESCE(marks, 0)` where absent students count as zero.
2. **Window Function Compatibility**: `DENSE_RANK() OVER (...)` requires MySQL 8.0+ or H2 2.x; verified compatible with our stack.
3. **Pagination**: `LIMIT 3 OFFSET 0` was verified against the 5 seeded student rows (returns Ananya `95.5`, Priya `92.0`, Aarav `88.5`).

See [verified-queries.sql](./verified-queries.sql) for the verified SQL script.
