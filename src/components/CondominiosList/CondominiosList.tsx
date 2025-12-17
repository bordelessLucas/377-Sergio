import type { Condominio } from '../../types/condominio';
import { HiOfficeBuilding } from 'react-icons/hi';
import './CondominiosList.css';

interface CondominiosListProps {
    condominios: Condominio[];
    onSelect: (condominio: Condominio) => void;
    selectedId?: string;
}

const CondominiosList = ({ condominios, onSelect, selectedId }: CondominiosListProps) => {
    if (condominios.length === 0) {
        return (
            <div className="condominios-empty">
                <p>Nenhum condomínio cadastrado ainda.</p>
            </div>
        );
    }

    return (
        <div className="condominios-list">
            <h3 className="section-title">Condomínios</h3>
            <div className="condominios-grid">
                {condominios.map((condominio) => (
                    <div
                        key={condominio.id}
                        className={`condominio-card ${selectedId === condominio.id ? 'selected' : ''}`}
                        onClick={() => onSelect(condominio)}
                    >
                        <div className="condominio-header">
                            <HiOfficeBuilding className="condominio-icon" />
                            <h4 className="condominio-name">{condominio.nome}</h4>
                        </div>
                        {condominio.endereco && (
                            <p className="condominio-address">
                                {condominio.endereco}
                                {condominio.cidade && `, ${condominio.cidade}`}
                                {condominio.estado && ` - ${condominio.estado}`}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CondominiosList;

