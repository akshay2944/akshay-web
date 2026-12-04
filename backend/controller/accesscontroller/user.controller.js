

export const getUser = async (req, res) => {
  try {
    console.log(req.body)
    const users = "aksahaut";

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};