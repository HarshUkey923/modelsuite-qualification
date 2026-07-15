export default function LoadingButton({
    loading,
    children,
    loadingText,
    className = "",
    ...props
}) {
    return (
        <button
            {...props}
            disabled={loading || props.disabled}
            className={`${className} ${
                loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
        >
            <div className="flex items-center justify-center gap-2">
                {loading && (
                    <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="opacity-25"
                        />
                        <path
                            d="M4 12a8 8 0 018-8"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="opacity-75"
                        />
                    </svg>
                )}

                {loading ? loadingText : children}
            </div>
        </button>
    );
}