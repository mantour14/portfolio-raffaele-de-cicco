// Champ contrôlé : la valeur vit dans le state du parent
export default function BarreRecherche({ valeur, onChange }) {
  return (
    <div className="recherche">
      <label htmlFor="recherche">Rechercher un projet</label>
      <input
        id="recherche"
        type="search"
        placeholder="automates, régulation, câblage…"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
