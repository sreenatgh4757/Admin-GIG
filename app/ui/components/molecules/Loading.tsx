import LoadingSpinner from "../atoms/LoadingSpinner";

export default function Loading() {
    return (
        <div className="flex min-h-full items-center justify-center">
            <LoadingSpinner />
        </div>
    );
}