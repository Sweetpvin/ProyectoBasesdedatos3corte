const { runETL } = require("../utils/etl");

exports.triggerETL = async (req, res) => {
  try {
    const result = await runETL();
    res.json({
      message: "ETL Process completed successfully",
      syncedCount: result.count
    });
  } catch (error) {
    res.status(500).json({
      message: "ETL Process failed",
      error: error.message
    });
  }
};
