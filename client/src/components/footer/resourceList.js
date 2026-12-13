export default function ResourceList({ title, children }) {
    return (
        <div>
            <h3 className="mb-5">
                {title}
            </h3>
            <ul className="flex flex-col gap-[24px]">
                {
                    children
                }
            </ul>
        </div>
    )
};
