import { Notification, toaster } from "rsuite";
import Translation from "../translation/translation";

export const handleApiError = (error) => {
  toaster.push(
    <Notification type="error" header={Translation.errorHeader} closable>
      {error?.response?.data?.title ||
        error?.response?.data?.message ||
        Translation.error}
    </Notification>,
    { placement: "topEnd" }
  );
};
