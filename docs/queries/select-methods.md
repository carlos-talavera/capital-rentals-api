# Select Methods Documentation

## Overview

Select methods across query classes ensure that nested selections are properly initialized before adding specific fields. This pattern prevents runtime errors by guaranteeing that the necessary object structures are in place.

## Common Pattern

- **Initialization**: Each select method ensures that the nested object exists and is correctly initialized as an object. This step is crucial because TypeScript may infer types that include non-object types (e.g., `boolean`), which can lead to type errors when attempting to access or modify properties. By validating the type, we guarantee that the `select` structure is properly set up before adding fields, preventing runtime errors and ensuring type safety.
- **Field Addition**: Safely adds the desired fields to the selection structure.

## Example Usage

- `selectOwnerUuid()`: Initializes the `owner` selection and adds the `uuid` field.
- `selectCityName()`: Initializes the `city` selection and adds the `name` field.
