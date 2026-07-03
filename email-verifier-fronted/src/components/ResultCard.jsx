const ResultCard = ({ result }) => {

    const statusClass = {
        'ACTIVE' : 'active',
        'INVALID': 'invalid',
        'UNKNOWN': 'unknown'
    }[result.status] || 'unknown';

    const badgeClass = {
        'ACTIVE' : 'badge-active',
        'INVALID': 'badge-invalid',
        'UNKNOWN': 'badge-unknown'
    }[result.status] || 'badge-unknown';

    const checks = [
        { label: 'Syntax Valid',              passed: result.syntaxValid },
        { label: 'Domain & MX Record Exists', passed: result.domainExists },
        { label: 'Mailbox Exists (SMTP)',      passed: result.mailboxExists },
        { label: 'Deliverable',               passed: result.isDeliverable },
    ];

    return (
        <div className={`result-card ${statusClass}`}>
            <span className={`status-badge ${badgeClass}`}>
                {result.status}
            </span>
            <div className="result-email">📧 {result.email}</div>
            <div className="result-message">{result.message}</div>
            <div className="checklist">
                {checks.map((check, i) => (
                    <div className="check-item" key={i}>
                        <span className="check-icon">
                            {check.passed ? '✅' : '❌'}
                        </span>
                        <span>{check.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultCard;