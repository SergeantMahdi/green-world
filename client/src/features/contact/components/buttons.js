export default function SubmitButton({ children, disabled = false }) {
    return (
        <button
            disabled={disabled}
            type="submit"
            className="cursor-pointer transition-colors bg-primary-900 rounded-lg py-1 disabled:bg-color-gray md:hover:bg-(--primary-color-600)">
            {children}
        </button>
    )
};
