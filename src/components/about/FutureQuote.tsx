import Text from '../ui/Text';

const SECTION_STYLES = {
	quote: 'max-w-2xl p-6 mx-auto mb-8 text-center border bg-white border-[var(--color-stone-200)]',
};

export const FutureQuote = () => (
	<div className={SECTION_STYLES.quote}>
		<Text variant="quote" className="text-[var(--color-stone-700)]">
			&ldquo;Small, consistent contributions compound over time — in code, in people, and in the world around us.&rdquo;
		</Text>
	</div>
);