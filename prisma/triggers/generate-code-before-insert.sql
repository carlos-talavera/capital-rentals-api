/*
 * Trigger: generate_code_before_insert
 * Purpose: Automatically generates a unique code for each new property record before it is inserted into the database.
 * Notes: Calls the generate_unique_code function to ensure the code is unique.
 */
DO $$
BEGIN
    -- Check if the trigger already exists
    IF NOT EXISTS (
        SELECT 1
        FROM pg_trigger
        JOIN pg_class ON pg_class.oid = pg_trigger.tgrelid
        JOIN pg_namespace ON pg_namespace.oid = pg_class.relnamespace
        WHERE tgname = 'generate_code_before_insert'
        AND relname = 'properties'
        AND nspname = 'public' -- If another schema is used, replace 'public' with the actual schema name
    ) THEN
        -- Create the trigger if it does not exist
        CREATE TRIGGER generate_code_before_insert
        BEFORE INSERT ON properties
        FOR EACH ROW EXECUTE FUNCTION generate_unique_code();
    END IF;
END;
$$;