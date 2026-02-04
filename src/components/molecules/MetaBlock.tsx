import Typography from "@/components/atoms/Typography";

interface MetaBlockProps {
    label: string;
    value: string;
    highlight?: boolean;
}

function MetaBlock({
    label,
    value,
    highlight,
}: MetaBlockProps) {
    return (
        <div className="flex flex-col items-start">
            <Typography
                size="lg"
                weight="medium"
                color={"primary"}
                className="mb-1"
            >
                {value}
            </Typography>
            <Typography size="sm" color="secondary">
                {label}
            </Typography>
        </div>
    );
}


export default MetaBlock;