export default function ProcessList({ children }) {

    return (
        <ol className="flex flex-col justify-center w-full max-w sm:px-(--paddingX-phone) ">
            {children}
        </ol>)
};
