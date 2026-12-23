

const globalInputStyle = "border-2 rounded-lg  border-gray focus:border-green-500 placeholder:text-gray bg-white focus:outline-hidden"

export function Input({ name, label, placeholder = "", error = null }) {

    return (
        <div className="flex flex-col gap-1">
            <label
                className="font-semibold"
                htmlFor={name}>
                {label}
            </label>
            <input
                className={`${globalInputStyle} px-2 ${error ? "border-red-600" : ""}`}
                type="text"
                name={name}
                id={name}
                placeholder={placeholder} />
            {
                error &&
                <p className="text-red-600">
                    {error}
                </p>
            }
        </div>
    )
}


export function TextArea({ name, label, placeholder = "", error = null }) {
    return (
        <div className="flex flex-col gap-1">
            <label
                className="font-semibold"
                htmlFor={name}>
                {label}
            </label>
            <textarea
                rows={10}
                className={`${globalInputStyle} resize-none px-2 ${error ? "border-red-600" : ""}`}
                name={name}
                id={name}
                placeholder={placeholder}>
            </textarea>
            {
                error &&
                <p className="text-red-600">
                    {error}
                </p>
            }
        </div>
    )
}