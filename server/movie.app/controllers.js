export const signup = (req, res) => {
  res.json({
    success: true,
    message: "Signup successful",
    data: req.validatedData,
  });
};

export const login = (req, res) => {
  res.json({
    success: true,
    message: "Login successful",
    data: req.validatedData,
  });
};