export function Spinner(){
    return (
        <div className="flex items-center justify-center">
            <div className="h-14 w-14 animate-spin rounded-full border-8" 
                style={{
                    borderTopColor: "var(--background-3)",
                    borderRightColor: "var(--background-3)",
                    borderBottomColor: "var(--background-3)",
                    borderLeftColor: "var(--muted)",
                }}
            />                            
        </div>
    )
}