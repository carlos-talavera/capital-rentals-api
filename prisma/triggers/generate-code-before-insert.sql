/*
 * Trigger: generate_code_before_insert
 * Purpose: Automatically generates a unique code for each new property record before it is inserted into the database.
 * Notes: Calls the generate_unique_code function to ensure the code is unique.
 */
CREATE TRIGGER generate_code_before_insert
BEFORE INSERT ON properties
FOR EACH ROW EXECUTE FUNCTION generate_unique_code();