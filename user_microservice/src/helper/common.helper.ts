export const validateJoiSchema = (schema,object) =>{
    const validate = schema.validate(object);
    if (validate.error) {
        const errorMessages = validate.error.details.map((d) => d.message).join();
        return errorMessages;
    }
    return null;
};