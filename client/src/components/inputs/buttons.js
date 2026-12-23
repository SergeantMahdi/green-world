export default function SubmitButton({ children }) {
    return (
        <button
            type="submit"
            className="cursor-pointer transition-colors bg-primary-900 rounded-lg py-1 md:hover:bg-(--primary-color-600)">
            {children}
        </button>
    )
};
