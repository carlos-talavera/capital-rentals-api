/*
 * Trigger: generate_transaction_price_after_insert_or_update
 * Purpose: 
 *   Automatically updates the 'price' column in the 'transactions' table for a given transaction whenever an offer 
 *   is inserted or updated. This is achieved by invoking the 'update_transaction_price_based_on_latest_owner_offer' function.
 * Notes: 
 *   - Fires AFTER INSERT OR UPDATE on the 'offers' table.
 *   - Checks for existence before creating to avoid duplicate triggers.
 *   - Ensures that the transaction price is always up-to-date with the latest relevant offer from an owner.
 */
DO $$
BEGIN
    -- Check if the trigger already exists on the offers table in the public schema.
    IF NOT EXISTS (
        SELECT 1
        FROM pg_trigger
        JOIN pg_class ON pg_class.oid = pg_trigger.tgrelid
        JOIN pg_namespace ON pg_namespace.oid = pg_class.relnamespace
        WHERE tgname = 'generate_transaction_price_after_insert_or_update'
        AND relname = 'offers'
        AND nspname = 'public'
    ) THEN
        -- Create the trigger if it does not exist.
        CREATE TRIGGER generate_transaction_price_after_insert_or_update
        AFTER INSERT OR UPDATE ON offers
        FOR EACH ROW
        EXECUTE FUNCTION generate_transaction_price();
    END IF;
END;
$$;

