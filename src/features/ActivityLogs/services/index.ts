import Client from "../../../api";

export const fetchLogsService = async () => {
  const response = await new Client().admin.activities.getLogs();
  return response.data;
};
