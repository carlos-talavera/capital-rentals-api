/*
 * Function: generate_full_name
 * Purpose: Concatenates first_name and last_name to automatically generate the full_name for each entity record.
 * Returns: Trigger
 * Notes: This function is intended to be executed as a trigger before INSERT or UPDATE on the entities table.
 */
CREATE OR REPLACE FUNCTION generate_full_name()
RETURNS TRIGGER AS $$
BEGIN
    NEW.full_name := NEW.first_name || ' ' || NEW.last_name;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
