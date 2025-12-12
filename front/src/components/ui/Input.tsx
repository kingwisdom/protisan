export default function Input({ label, ...props }: any) {
    return (
        <div className="form-control w-full mb-3">
            {label && <label className="label"><span className="label-text font-medium">{label}</span></label>}
            <input {...props} className="input input-bordered w-full rounded-full" />
        </div>
    );
}