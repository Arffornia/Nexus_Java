export enum Step {
    FETCHING = "FETCHING",
    DOWNLOADING = "DOWNLOADING",
    EXTRACTING = "EXTRACTING",
    CLEANING = "CLEANING",
    DONE = "DONE"
}

export interface Callback {
    onStep(step: Step): void;
    /**
     * Called for every chunk of the archive during `DOWNLOADING`.
     * `totalBytes` is null when the server does not send the size.
     */
    onDownloadProgress?(receivedBytes: number, totalBytes: number | null): void;
}