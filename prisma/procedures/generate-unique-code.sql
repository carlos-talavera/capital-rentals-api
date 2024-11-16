/*
 * Function: generate_unique_code
 * Purpose: Generates a unique code for properties.
 * Returns: Trigger
 * Notes: Generates a random code and ensures uniqueness within the properties table.
 */
CREATE OR REPLACE FUNCTION generate_unique_code()
RETURNS TRIGGER AS $$
DECLARE
    generated_code TEXT;
BEGIN
    LOOP
        -- Generate a potential unique code
        generated_code := concat(
            chr(65 + floor(random() * 26)::int),
            chr(65 + floor(random() * 26)::int),
            chr(65 + floor(random() * 26)::int),
            '-',
            to_char(floor(random() * 1000)::int, 'FM000')
        );

        -- Check if the code is unique
        IF NOT EXISTS (SELECT 1 FROM properties WHERE code = generated_code) THEN
            NEW.code := generated_code;
            RETURN NEW;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;