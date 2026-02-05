import Typography from "../atoms/Typography";
import InputField from "../atoms/InputField";
import { TrashIcon } from "@phosphor-icons/react";
import { Asset } from "@/data/assets";

const AllocationCard = ({ asset, location, onChange, onRemove }: { asset: Asset, location: number, onChange: (id: string, value: string) => void, onRemove: (id: string) => void }) => {
    return (
        <div className="flex items-center justify-between gap-3">
            <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                    <Typography size="lg" weight="medium" color="success">
                        {asset.name}
                    </Typography>
                    <Typography size="md" color="secondary">
                        {asset.instrument}
                    </Typography>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <InputField
                    type="number"
                    value={location > 0 ? location : ''}
                    placeholder="0"
                    endIcon={<span className="text-text-secondary">%</span>}
                    onChange={(e) => onChange(asset.id, e.target.value)}
                    min={0}
                    max={100}
                    className="min-w-24 max-w-24 "
                    style={{
                        borderRadius: "8px",
                    }}
                />
                <button onClick={() => onRemove(asset.id)}>
                    <TrashIcon size={20} color="#262C2F" />
                </button>
            </div>
        </div>
    )
}

export default AllocationCard;