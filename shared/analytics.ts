type TransferEvent =
  | "sender_stream_started"
  | "receiver_camera_started"
  | "receiver_camera_failed"
  | "receiver_transfer_verified"
  | "receiver_integrity_failed"
  | "receiver_save_clicked"
  | "web_app_installed";

export function track(event: TransferEvent): void {
  const { umami } = window as Window & { umami?: { track(name: string): Promise<unknown> } };
  void umami?.track(event).catch(() => undefined);
}
