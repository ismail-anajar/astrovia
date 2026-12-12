import { FaqItemDt } from "@/types/custom-dt";

interface FaqSingleItemProps {
    item: FaqItemDt;
    index: number;
    isOpen: boolean;
    onToggle: () => void;
}

const FaqSingleItem = ({
    item,
    index,
    isOpen,
    onToggle,
}: FaqSingleItemProps) => {
    const question = item.title ?? item.question ?? "";
    const answer = item.content ?? item.answer ?? "";
    const panelId = `faq-${item.id}`;
    const buttonId = `${panelId}-button`;

    return (
        <div className="tp-faq-item tp_fade_anim" data-delay=".3">
            <h2 className="accordion-header">
                <button
                    className={`tp-faq-button ${isOpen ? "" : "collapsed"}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    id={buttonId}
                    onClick={onToggle}
                >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {question}
                </button>
            </h2>

            <div
                id={panelId}
                className={`tp-faq-collapse collapse ${
                    isOpen ? "show" : ""
                }`}
                role="region"
                aria-labelledby={buttonId}
            >
                <div className="tp-faq-body">
                    <p>{answer}</p>
                </div>
            </div>
        </div>
    );
};

export default FaqSingleItem;
