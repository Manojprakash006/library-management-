import Client from "../../../api";

export const fetchLogsService = async (params?: any) => {
  const response = await new Client().admin.activities.getLogs(params);
  return response.data;
};
