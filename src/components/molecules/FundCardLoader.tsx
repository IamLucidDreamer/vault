

function FundCardLoader() {
    return (
        <div className="rounded-xl p-5 shadow-card transition-colors border border-gray-100 flex flex-col items-start justify-start gap-2 bg-surface-primary animate-pulse">
            <div className="w-1/2 bg-gray-100 h-5 py-1" />
            <div className="w-1/2 bg-gray-100 h-5 py-2.5" />
            <div className="w-full bg-gray-100 h-5 py-1" />
            <div className="w-full bg-gray-100 h-5 py-1" />
        </div>
    );
}

export default FundCardLoader;