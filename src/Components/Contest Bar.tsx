import {useState} from "react";
import './CircleBar.css'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
enum contestRules {
    SINGLE_CONTEST,
    DOUBLES_CONTEST,
    GRAND_FESTIVAL,
}
export default function ContestBar(props){
    let startingAppeal;
    switch(props.contestType){
        case contestRules.SINGLE_CONTEST:
            startingAppeal = 250
            break;
        case "DOUBLES_CONTEST":
            startingAppeal= 425
            break;
        case "GRAND_FESTIVAL":
            startingAppeal = 475
            break;
        default:
            startingAppeal = props.customStartingAppeal
            break;
    }
    const [fullAppeal, setFullAppeal] = useState<number>(startingAppeal)
    const [currentAppeal, setCurrentAppeal] = useState<number>(startingAppeal);
    const [damageValue, setDamageValue] = useState<number>(0)
    const [addAppeal, setAddAppeal] = useState<boolean>(false)
    const [circleMode, setCircleMode] = useState<boolean>(false)
    const [percent, setPercent] = useState<number>(100);
    return (
        <div>
            if(circleMode){
            <>
                <div
                    className="circular-progress"
                    style={{ '--progress': `${currentAppeal / fullAppeal}%` }}
                    role="progressbar"
                    aria-valuenow={percent}
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    <span className="progress-value">{percent}%</span>
                </div>
            </>
            }
            else{
                <progress max={fullAppeal} style={{ backgroundColor: "#ebe9b3" }} value={currentAppeal}></progress>
            }
            <label htmlFor="appealDamage">Input Appeal Damage</label>
            <input
                id="appealDamage"
                type="number"
                value={damageValue}
                pattern="[0-9]*"
                onInput={this.value = this.value.replace(/[^0-9]/g, '')}
                onChange={
                    (e) =>
                        setDamageValue(Number(e.target.value))
                }
            >
            </input>
            <button
                onClick={()=>{
                    if(addAppeal) {
                        setCurrentAppeal(currentAppeal + damageValue)
                        if((currentAppeal + damageValue) < fullAppeal) {
                            setPercent((currentAppeal + damageValue) / fullAppeal)
                        }
                        else{
                            setFullAppeal(currentAppeal + damageValue)
                            setPercent(100)
                        }
                    }
                    else{
                        setCurrentAppeal(currentAppeal - damageValue)
                    }
                }}
            >
            </button>
            <input type="checkbox" checked={addAppeal} onChange={()=>setAddAppeal(!addAppeal)}>
                Add Appeal Points
            </input>
            <input type={"checkbox"} checked={circleMode} onChange={()=>setCircleMode(!circleMode)}>
                Circle Contest bar mode
            </input>
        </div>
    )
}