export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    console.log(result);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        errors: result.error.flatten(),
      });
    }

    req.validatedData = result.data;

    next();
  };
};