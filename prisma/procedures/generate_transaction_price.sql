/*
 * Function: generate_transaction_price
 * Purpose: 
 *   Updates the 'price' column in the 'transactions' table to reflect the amount of the latest non-deleted offer 
 *   associated with a transaction where the entity type is 'OWNER'.
 * Returns: Trigger
 * Notes: 
 *   - This function is intended to be executed as a trigger AFTER INSERT or UPDATE on the 'offers' table.
 *   - It calculates the latest offer amount by ordering offers by 'created_at' in descending order and 
 *     selecting the first one that meets the criteria.
 *   - The function uses COALESCE to ensure that if no valid offer is found, the price is set to 0.
 */
CREATE OR REPLACE FUNCTION generate_transaction_price()
RETURNS TRIGGER AS $$
DECLARE
    latest_offer_amount INT;
BEGIN
    -- Find the latest offer amount where the entity type is OWNER and the offer is not deleted
    SELECT o.amount
    INTO latest_offer_amount
    FROM offers o
    JOIN entities e ON o.entity_id = e.id
    WHERE o.transaction_id = NEW.transaction_id
      AND e.type = 'OWNER'
      AND o.deleted_at IS NULL
    ORDER BY o.created_at DESC
    LIMIT 1;

    -- Update the price in the transactions table
    UPDATE transactions
    SET price = COALESCE(latest_offer_amount, 0)
    WHERE id = NEW.transaction_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;