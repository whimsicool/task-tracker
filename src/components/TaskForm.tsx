type Props = {
  input: string;
  onInputChange: (value: string) => void;
  onAdd: (e: React.FormEvent) => void;
};

export function TaskForm({ input, onInputChange, onAdd }: Props) {
  return (
    <form className="form" onSubmit={onAdd}>
      <input
        className="input"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="New task…"
      />
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  );
}
