/*
 * Trigger: generate_full_name_before_insert_or_update
 * Purpose: Automatically populates the full_name field for each new or updated entity record by invoking the generate_full_name function.
 * Notes: 
 *   - Fires BEFORE INSERT OR UPDATE on the entities table.
 *   - Checks for existence before creating to avoid duplicates.
 */
DO $$
BEGIN
    -- Check if the trigger already exists on the entities table in the public schema.
    IF NOT EXISTS (
        SELECT 1
        FROM pg_trigger
        JOIN pg_class ON pg_class.oid = pg_trigger.tgrelid
        JOIN pg_namespace ON pg_namespace.oid = pg_class.relnamespace
        WHERE tgname = 'generate_full_name_before_insert_or_update'
          AND relname = 'entities'
          AND nspname = 'public'
    ) THEN
        -- Create the trigger if it does not exist.
        CREATE TRIGGER generate_full_name_before_insert_or_update
        BEFORE INSERT OR UPDATE ON entities
        FOR EACH ROW EXECUTE FUNCTION generate_full_name();
    END IF;
END;
$$;
