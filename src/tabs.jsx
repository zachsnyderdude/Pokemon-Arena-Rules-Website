import {
  bodyText, bodyText2, bodyText3, bodyText4, bodyText6, bodyTextSup, bodyTextSup2,
  header, headerTall, list1, list2, list3, olist,
  listContainer, listColumn, divider,
  section1, section2, section3, section4, section5, section6, section7, section8, section9,
  charizardLayout, gengarLayout, textPanel, panelHeading,
} from "./classes";

// ---------------------------------------------------------------------------
// Each tab is its own small component so App.jsx and main.jsx stay short.
// ---------------------------------------------------------------------------

function Overview() {
  return (
    <>
      <section className={section1}>
        <img src="/images/gameOverview.png" alt="game overview" className={header} />
        <p className={bodyText}>
          Pokémon Arena! is a head-to-head battle game inspired by games like Dice Throne.<br />
          Players select a Pokémon and use attacks, defenses, and strategy to reduce their opponent’s HP to 0.<br />
          The game supports multiplayer and team formats, but this rulebook focuses on <strong>1v1 battles</strong>.
        </p>
      </section>

      <section className={section2}>
        <p className={bodyTextSup}>Each player:</p>
        <ul className={list1}>
          <li className={bodyText2}>Chooses 1 Pokémon</li>
          <li className={bodyText2}>Uses a unique deck</li>
          <li className={bodyText2}>Builds their stats over time</li>
          <li className={bodyText2}>Uses attacks and defenses to outplay their opponent</li>
        </ul>
      </section>
    </>
  );
}

function Mechanics() {
  return (
    <>
      <img src="/images/coreMechanics.png" alt="core mechanics" className={header} />

      <OverviewPanel>
        Before the battle begins, each player picks a Pokémon and gets its character mat. Your Pokémon decides your typing, your passive ability, and the moves in your deck.
      </OverviewPanel>

      <section className={section3}>
        <div className={listContainer}>
          <div className={listColumn}>
            <p className={bodyTextSup}>Each player selects one Pokemon to play as:</p>
            <ul className={list1}>
              <li className={bodyText3}>Charizard (Fire/Flying)</li>
              <li className={bodyText3}>Pikachu (Electric)</li>
              <li className={bodyText3}>Exeggutor (Grass/Psychic)</li>
              <li className={bodyText3}>Greninja (Water/Dark)</li>
              <li className={bodyText3}>Alolan Ninetales (Fairy/Ice)</li>
              <li className={bodyText3}>Gengar (Ghost/Poison)</li>
              <li className={bodyText3}>Lucario (Fighting/Steel)</li>
              <li className={bodyText3}>Garchomp (Ground/Dragon)</li>
            </ul>
          </div>

          <div className={divider}></div>

          <div className={listColumn}>
            <p className={bodyTextSup}>Each Pokemon has a character mat, which includes:</p>
            <ul className={list1}>
              <li className={bodyText3}>Passive ability</li>
              <li className={bodyText3}>Description</li>
              <li className={bodyText3}>Type</li>
              <li className={bodyText3}>Innate attack</li>
              <li className={bodyText3}>Slots for 4 attack moves and 2 defense moves</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function Values() {
  return (
    <>
      <img src="/images/startingValues.png" alt="starting values" className={header} />

      <OverviewPanel>
        Every player starts the battle on equal footing. These are the HP, resources, and cards each player begins the game with.
      </OverviewPanel>

      <section className={charizardLayout}>
        <img src="/images/charizard_background2.webp" alt="charizard" className="w-1/2 max-[850px]:w-full" />

        <div className={`${section4} w-3/5 text-left max-[850px]:w-full max-[850px]:text-center`}>
          <p className={bodyTextSup}>Health (HP)</p>
          <ul className={list2}>
            <li className={bodyText4}>Recommended starting HP: 40</li>
            <li className={bodyText4}>Maximum HP: Starting HP + 10</li>
          </ul>

          <p className={bodyTextSup}>Starting Resources</p>
          <ul className={list2}>
            <li className={bodyText4}>5 Energy Points (EP)</li>
            <li className={bodyText4}>5 Ability Points (AP)</li>
          </ul>

          <p className={bodyTextSup}>Starting Setup</p>
          <ul className={list2}>
            <li className={bodyText4}>Draw 5 cards</li>
            <li className={bodyText4}>
              You may place:
              <ul className={list2}>
                <li className={bodyText4}>1 attack move (free)</li>
                <li className={bodyText4}>1 defense move (free)</li>
              </ul>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

function Decks() {
  return (
    <>
      <img src="/images/decksAndCards.png" alt="decks and cards" className={header} />

      <OverviewPanel>
        Each Pokémon has its own 60-card deck of attack moves, defense moves, and items. These cards are how you build your Pokémon’s moveset over the course of the battle.
      </OverviewPanel>

      <section className={gengarLayout}>
        <div className={`${section5} w-2/5 text-left max-[850px]:w-full`}>
          <p className={bodyTextSup}>Each Pokémon has its own deck consisting of:</p>

          <ul className={list2}>
            <li className={bodyText4}>
              20 Attack Moves
              <ul className={list2}>
                <li className={bodyText4}>10 Attack (Atk)</li>
                <li className={bodyText4}>10 Special Attack (Sp Atk)</li>
              </ul>
            </li>
          </ul>

          <ul className={list2}>
            <li className={bodyText4}>
              10 Defense Moves
              <ul className={list2}>
                <li className={bodyText4}>5 Defense (Def)</li>
                <li className={bodyText4}>5 Special Defense (Sp Def)</li>
              </ul>
            </li>
          </ul>

          <ul className={list2}>
            <li className={bodyText4}>30 Item Cards</li>
          </ul>
        </div>

        <img src="/images/gengar.webp" alt="gengar" className="w-1/2 max-[850px]:w-full" />
      </section>

      <section className={section6}>
        <p className={bodyTextSup}>Card Rules</p>
        <ul className={list2}>
          <li className={bodyText6}>You may place 1 new move per turn</li>
          <li className={bodyText6}>Placing a move costs 3 EP</li>
          <li className={bodyText6}>
            You can have:
            <ul className={list2}>
              <li className={bodyText6}>Up to 4 attack moves</li>
              <li className={bodyText6}>Up to 2 defense moves</li>
            </ul>
          </li>
          <li className={bodyText6}>Cards that are already on the mat cannot be sold. They can only be discarded.</li>
          <li className={bodyText6}>Cards from your hand can be sold for 1 EP and 1 AP each</li>
          <li className={bodyText6}>
            Cards that are discarded from your mat or if they were sold, go into the discard pile face up
          </li>
          <li className={bodyText6}>
            If you run out of cards, reshuffle your discard pile and use that as your new deck
          </li>
          <li className={bodyText6}>
            You can have a maximum of 5 cards in your hand at a time
            <ul className={list2}>
              <li className={bodyText6}>When your turn is over, you must end it with 5 or less cards in your hand</li>
            </ul>
          </li>
        </ul>
      </section>
    </>
  );
}

function EnergyPoints() {
  return (
    <>
      <img src="/images/energy&AbilityPoints.png" alt="energy and ability points" className={headerTall} />

      <OverviewPanel>
        Energy Points (EP) and Ability Points (AP) are the two resources that power everything you do. EP is mostly spent on setting up your mat, while AP is mostly spent on attacking and defending. Leveling up costs both.
      </OverviewPanel>

      <section className={section7}>
        <div className={listContainer}>
          <div className={listColumn}>
            <p className={bodyTextSup}>These are your two main resources:</p>
            <br />
            <p className={bodyTextSup2}>Energy Points (EP)</p>
            <p className={bodyText4}>Used for:</p>
            <ul className={list3}>
              <li className={bodyText4}>Placing moves (3 EP)</li>
              <li className={bodyText4}>Drawing extra moves (5 EP)</li>
              <li className={bodyText4}>Refining (see below)</li>
              <li className={bodyText4}>Leveling</li>
            </ul>
          </div>

          <div className={divider}></div>

          <div className={`${listColumn} mt-[5%]`}>
            <p className={bodyTextSup2}>Ability Points (AP)</p>
            <p className={bodyText4}>Used for:</p>
            <ul className={list3}>
              <li className={bodyText4}>Performing attacks</li>
              <li className={bodyText4}>Using defense</li>
              <li className={bodyText4}>Activating move abilities</li>
              <li className={bodyText4}>Leveling up</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={section8}>
        <div className={listContainer}>
          <div className={listColumn}>
            <p className={bodyTextSup}>Gaining Resources</p>
            <br />
            <p className={bodyTextSup2}>During your Upkeep Phase:</p>
            <ul className={list3}>
              <li className={bodyText4}>Gain 5 EP</li>
              <li className={bodyText4}>Gain 3 AP</li>
              <li className={bodyText4}>Draw 1 card</li>
            </ul>

            <p className={bodyTextSup2}>You may also gain EP/AP through:</p>
            <ul className={list3}>
              <li className={bodyText4}>Dealing damage (Grants 1 EP)</li>
              <li className={bodyText4}>Placing moves (Grants 2 AP)</li>
              <li className={bodyText4}>Buffs or abilities</li>
            </ul>
          </div>

          <div className={divider}></div>

          <div className={listColumn}>
            <p className={bodyTextSup}>Refining</p>
            <br />
            <p className={bodyTextSup2}>Refining lets you filter your deck:</p>
            <ul className={list3}>
              <li className={bodyText4}>Look at the top 3 cards</li>
              <li className={bodyText4}>Choose 1 to keep</li>
              <li className={bodyText4}>Place the other 2 on the bottom</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

function Turns() {
  return (
    <>
      <img src="/images/turnStructure.png" alt="turn structure" className={header} />

      <OverviewPanel>
        Players take turns going through a set order of phases. Each turn you gain resources, set up your moves, and then attack your opponent.
      </OverviewPanel>

      <section className={section9}>
        <div className={listContainer}>
          <div className={listColumn}>
            <p className={bodyTextSup}>Each turn follows this order:</p>
            <ol className={olist}>
              <li className={bodyTextSup2}>
                Upkeep Phase
                <ul className={list2}>
                  <li className={bodyTextSup2}>Resolve status effects</li>
                  <li className={bodyTextSup2}>Gain 5 EP and 3 AP</li>
                  <li className={bodyTextSup2}>Draw 1 card</li>
                </ul>
              </li>
              <li className={bodyTextSup2}>
                Main Phase
                <p>You may perform any of the following:</p>
                <ul className={list2}>
                  <li className={bodyTextSup2}>Place a move (3 EP)</li>
                  <li className={bodyTextSup2}>Draw an extra card (5 EP)</li>
                  <li className={bodyTextSup2}>Refine (7 EP)</li>
                  <li className={bodyTextSup2}>Sell a card (gain 1 EP and 1 AP)</li>
                </ul>
              </li>
            </ol>
          </div>

          <div className={divider}></div>

          <div className={listColumn}>
            <ol start={3} className={olist}>
              <li className={bodyTextSup2}>
                Attacking Phase
                <p>(See Attacking below)</p>
              </li>
            </ol>
            <ol start={4} className={olist}>
              <li className={bodyTextSup2}>
                Defensive Phase
                <p>(Occurs during your attack. See Defending below)</p>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

function Mats() {
  return (
    <>
      <img src="/images/pokemonMats.png" alt="pokemon mats" className={header} />

      <OverviewPanel>
        Each Pokémon’s mat shows its passive ability, description, type, and innate attack, along with slots for 4 attack moves and 2 defense moves.
      </OverviewPanel>
      <div className="grid grid-cols-2 gap-5 w-full max-w-[1200px] mx-auto my-5 max-[850px]:grid-cols-1 max-[850px]:gap-3">
        {["charizard", "pikachu", "gengar", "umbreon"].map((name) => (
          <img
            key={name}
            src={`/images/${name}sMat.png`}
            alt={`${name[0].toUpperCase() + name.slice(1)} mat`}
            className="w-full border-[3px] border-black rounded-[15px]"
          />
        ))}
      </div>
    </>
  );
}

// A bordered text box like the other tabs' sections.
// Pass image="/images/your_picture.jpg" to give it a darkened background picture.
function TextPanel({ image, children }) {
  const style = image
    ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url("${image}")` }
    : undefined;
  return (
    <section className={textPanel} style={style}>
      {children}
    </section>
  );
}

// The "Overview" box that starts each section.
function OverviewPanel({ image, children }) {
  return (
    <TextPanel image={image}>
      <p className={panelHeading}>Overview</p>
      <p className={`${bodyText4} text-center`}>{children}</p>
    </TextPanel>
  );
}

// Two columns side by side with a black line between them (stacks on small screens).
function TwoColumns({ left, right }) {
  return (
    <div className={listContainer}>
      <div className={`${listColumn} flex-1`}>{left}</div>
      <div className={divider}></div>
      <div className={`${listColumn} flex-1`}>{right}</div>
    </div>
  );
}

// A simple bullet list. Items can be text or more JSX.
function Bullets({ items, ordered = false }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={ordered ? olist : list3}>
      {items.map((item, i) => (
        <li key={i} className={bodyText4}>
          {item}
        </li>
      ))}
    </List>
  );
}

function Stats() {
  return (
    <>
      <img src="/images/stats.png" alt="stats" className={header} />

      <TextPanel>
        <p className={panelHeading}>Overview</p>
        <p className={`${bodyText4} text-center`}>
          Stats represent how your Pokémon enhances or resists attacks beyond the base power of moves.
          Each stat ranges from 0 to 6.
        </p>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup2}>Offensive Stats</p>
              <Bullets items={["Attack (Atk)", "Special Attack (Sp Atk)"]} />
            </>
          }
          right={
            <>
              <p className={bodyTextSup2}>Defensive Stats</p>
              <Bullets items={["Defense (Def)", "Special Defense (Sp Def)"]} />
            </>
          }
        />
      </TextPanel>

      <TextPanel>
        <p className={panelHeading}>Stat Thresholds</p>
        <p className={`${bodyText4} text-center`}>
          Stats do not directly add or subtract damage per point. Instead, they provide bonuses at specific thresholds:
        </p>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup2}>Attack / Special Attack</p>
              <Bullets items={["0–1 → +0 damage", "2–3 → +1 damage", "4–5 → +2 damage", "6 → +3 damage (maximum)"]} />
            </>
          }
          right={
            <>
              <p className={bodyTextSup2}>Defense / Special Defense</p>
              <Bullets items={["0–1 → -0 damage", "2–3 → -1 damage", "4–5 → -2 damage", "6 → -3 damage (maximum)"]} />
            </>
          }
        />
      </TextPanel>

      <TextPanel>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup}>How Stats Work</p>
              <Bullets
                items={[
                  "Attack (Atk) increases bonus damage for Attack-type moves",
                  "Special Attack (Sp Atk) increases bonus damage for Special Attack-type moves",
                  "Defense (Def) reduces bonus damage from Attack-type moves",
                  "Special Defense (Sp Def) reduces bonus damage from Special Attack-type moves",
                  "Stats only affect bonus damage, not the base damage listed on cards",
                  <>
                    Attack stats are always compared against the matching defense:
                    <ul className={list2}>
                      <li className={bodyText4}>Atk vs Def</li>
                      <li className={bodyText4}>Sp Atk vs Sp Def</li>
                    </ul>
                  </>,
                ]}
              />
            </>
          }
          right={
            <>
              <p className={bodyTextSup}>Key Rules</p>
              <Bullets
                items={[
                  "Stats never reduce base damage",
                  "Maximum bonus from stats is +3 / -3",
                  "Stats are applied before defense cards reduce damage",
                  "If damage would be reduced to 0 or less, it instead deals 1 damage, provided the user’s relevant attacking stat (Attack or Special Attack) is at least 2",
                ]}
              />
            </>
          }
        />
      </TextPanel>
    </>
  );
}

function Leveling() {
  return (
    <>
      <img src="/images/levelingUp.png" alt="leveling up" className={header} />

      <OverviewPanel>
        Leveling up makes your Pokémon stronger over the course of the battle by healing it and giving you stat points to spend.
      </OverviewPanel>

      <TextPanel>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup}>Levels</p>
              <Bullets
                items={[
                  "All Pokémon start at Level 0",
                  "Max level is 8",
                  "Spend 10 EP + 10 AP to level up",
                  "Heal 5 HP upon a level up (cannot exceed max HP cap)",
                ]}
              />
            </>
          }
          right={
            <>
              <p className={bodyTextSup}>Stat Points</p>
              <Bullets
                items={[
                  "Levels 1–4 → gain 1 stat point",
                  "Levels 5–8 → gain 2 stat points",
                  "Total stat points at max level: 12",
                  "Each stat caps at 6",
                  "Choose carefully—you cannot max everything",
                ]}
              />
            </>
          }
        />
      </TextPanel>
    </>
  );
}

function Attacking() {
  return (
    <>
      <img src="/images/attacking.png" alt="attacking" className={header} />

      <TextPanel>
        <p className={panelHeading}>Overview</p>
        <p className={`${bodyText4} text-center`}>
          Attacking happens during the Attacking Phase of your turn. You are not required to attack, and you may only
          attack once per turn. Each attack uses either Attack (Atk) or Special Attack (Sp Atk).
        </p>
        <p className={`${bodyText4} text-center`}>
          Each Pokémon has an Innate Attack, which requires no AP to use but is very weak. It will always deal 1 damage.
          Tokens can modify it.
        </p>
      </TextPanel>

      <TextPanel>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup}>Typing</p>
              <p className={bodyText4}>
                When attacking, compare the type of your attack move to the type of the opponent’s defense move:
              </p>
              <Bullets
                items={[
                  "Enhanced (type advantage): +2 damage",
                  "Weakened (type disadvantage): -2 damage",
                  "Neutral: no change",
                ]}
              />
              <p className={bodyTextSup2}>Examples:</p>
              <Bullets
                items={[
                  "Fire attack vs Grass defense → Enhanced (+2)",
                  "Fire attack vs Water defense → Weakened (-2)",
                  "Fire attack vs Electric defense → Neutral",
                ]}
              />
            </>
          }
          right={
            <>
              <p className={bodyTextSup}>Attacking Details</p>
              <Bullets
                items={[
                  "Attacks require AP, listed on the card",
                  "Stronger moves typically cost more AP",
                  "If you don’t have enough AP (or choose not to spend it), you may use your Innate Attack instead",
                  "Buffs and debuffs are applied before damage is calculated",
                  "Status effects are applied after damage is dealt",
                  "You may only use one attack per turn",
                ]}
              />
            </>
          }
        />
      </TextPanel>

      <TextPanel>
        <p className={panelHeading}>Attack Steps</p>
        <p className={`${bodyText4} text-center`}>To perform an attack, resolve the following steps in order:</p>
        <TwoColumns
          left={
            <Bullets
              ordered
              items={[
                <>Declare Attack<ul className={list2}><li className={bodyText4}>Choose one attack move from your active moves</li><li className={bodyText4}>Pay the required AP cost</li></ul></>,
                <>Opponent Defends<ul className={list2}><li className={bodyText4}>The defending player selects one of their defense cards</li><li className={bodyText4}>They pay the required AP cost</li></ul></>,
                <>Calculate Base Damage<ul className={list2}><li className={bodyText4}>Start with the attack’s listed damage</li></ul></>,
                <>Apply Typing<ul className={list2}><li className={bodyText4}>Enhanced: +2 damage (type advantage)</li><li className={bodyText4}>Weakened: -2 damage (type disadvantage)</li><li className={bodyText4}>Neutral: no change</li></ul></>,
              ]}
            />
          }
          right={
            <ol start={5} className={olist}>
              <li className={bodyText4}>
                Apply Stat Bonuses
                <ul className={list2}>
                  <li className={bodyText4}>Attack moves use Atk vs Def</li>
                  <li className={bodyText4}>Special Attack moves use Sp Atk vs Sp Def</li>
                  <li className={bodyText4}>Add attacker’s bonus, subtract defender’s bonus</li>
                </ul>
              </li>
              <li className={bodyText4}>
                Apply Defense Card
                <ul className={list2}>
                  <li className={bodyText4}>Subtract the amount blocked by the defense card</li>
                </ul>
              </li>
              <li className={bodyText4}>
                Final Damage
                <ul className={list2}>
                  <li className={bodyText4}>Deal the remaining damage to the defending Pokémon’s HP</li>
                  <li className={bodyText4}>If damage is 0 or less, deal 1 damage instead</li>
                </ul>
              </li>
              <li className={bodyText4}>
                Resolve Effects
                <ul className={list2}>
                  <li className={bodyText4}>Apply any status effects, buffs, or debuffs listed on the move</li>
                </ul>
              </li>
            </ol>
          }
        />
      </TextPanel>
    </>
  );
}

function Defending() {
  return (
    <>
      <img src="/images/defending.png" alt="defending" className={header} />

      <TextPanel>
        <p className={panelHeading}>Overview</p>
        <p className={`${bodyText4} text-center`}>
          Defending occurs when your opponent attacks you. You may use one of your active defense cards to reduce
          incoming damage.
        </p>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup}>Defending Rules</p>
              <Bullets
                items={[
                  "You may use 1 defense card per attack",
                  "Defense cards require AP to use",
                  "You must choose a defense card after the attack is declared",
                ]}
              />
            </>
          }
          right={
            <>
              <p className={bodyTextSup}>Defense Resolution</p>
              <p className={bodyText4}>During an attack:</p>
              <Bullets
                ordered
                items={[
                  "Choose a defense card",
                  "Spend the required AP",
                  "Apply Typing (handled during attack calculation)",
                  "Subtract the defense card’s block value",
                  "Remaining damage is applied to your HP",
                ]}
              />
            </>
          }
        />
      </TextPanel>

      <TextPanel>
        <p className={panelHeading}>Strategy Notes</p>
        <p className={bodyText4}>When defending, consider:</p>
        <Bullets
          items={[
            "The type of the incoming attack (for Typing advantage)",
            <>
              Whether the attack is:
              <ul className={list2}>
                <li className={bodyText4}>Atk → use Def</li>
                <li className={bodyText4}>Sp Atk → use Sp Def</li>
              </ul>
            </>,
          ]}
        />
        <p className={bodyText4}>Choosing the correct defense card can significantly reduce damage.</p>
      </TextPanel>
    </>
  );
}

function Tokens() {
  const tokens = [
    ["Attack Boost", "Your next attack deals 1 additional damage."],
    ["Attack Drain", "Your next attack deals 1 less damage."],
    ["Defense Boost", "Your next defense blocks 1 additional damage."],
    ["Defense Drain", "Your next defense blocks 1 less damage."],
    ["EP Boost", "Gain 1 additional EP during your next upkeep."],
    ["EP Drain", "Gain 1 less EP during your next upkeep."],
    ["AP Boost", "Gain 1 additional AP during your next upkeep."],
    ["AP Drain", "Gain 1 less AP during your next upkeep."],
  ];
  const boosts = tokens.filter(([name]) => name.includes("Boost"));
  const drains = tokens.filter(([name]) => name.includes("Drain"));
  const showTokens = (list) =>
    list.map(([name, text]) => (
      <div key={name}>
        <p className={bodyTextSup2}>{name}</p>
        <p className={`${bodyText4} mb-4`}>{text} (Then discard)</p>
      </div>
    ));

  return (
    <>
      <img src="/images/tokens.png" alt="tokens" className={header} />

      <TextPanel>
        <p className={panelHeading}>Overview</p>
        <p className={`${bodyText4} text-center`}>
          Tokens can be obtained through using certain moves when attacking or defending. They are only usable once.
          Tokens give various different advantages.
        </p>
      </TextPanel>

      <TextPanel>
        <p className={panelHeading}>Token List</p>
        <TwoColumns left={showTokens(boosts)} right={showTokens(drains)} />
      </TextPanel>
    </>
  );
}

function StatusEffects() {
  const effects = [
    ["Bleed", "While Bleeding, take 1 damage during your upkeep phase. If already Bleeding, take 1 additional damage (stacks up to 3)."],
    ["Burn", "While Burned, take 1 damage during your upkeep phase. Target cannot use bonuses from Stats."],
    ["Paralysis", "While Paralyzed, you must spend 1 additional AP to use attack and defense moves."],
    ["Frozen", "While Frozen, you do not get any effects from Boost Tokens and gain 1 less EP."],
    ["Poison", "While Poisoned, take 1 damage during your upkeep phase. You cannot gain HP."],
    ["Confusion", "While Confused, you cannot use the same move twice in a row."],
    ["Sleep", "While Asleep, your attacks cannot benefit from Typing."],
  ];
  const showEffects = (list) =>
    list.map(([name, text]) => (
      <div key={name}>
        <p className={bodyTextSup2}>{name}</p>
        <p className={`${bodyText4} mb-4`}>{text}</p>
      </div>
    ));

  return (
    <>
      <img src="/images/statusEffects.png" alt="status effects" className={header} />

      <TextPanel>
        <p className={panelHeading}>Overview</p>
        <p className={`${bodyText4} text-center`}>
          Status effects are persistent conditions applied after damage is dealt. They resolve during the upkeep phase
          and can be applied by moves or abilities. Status effects remain active until removed by a move or item.
        </p>
      </TextPanel>

      <TextPanel>
        <TwoColumns left={showEffects(effects.slice(0, 4))} right={showEffects(effects.slice(4))} />
      </TextPanel>
    </>
  );
}

function Glossary() {
  return (
    <>
      <img src="/images/glossary.png" alt="glossary" className={header} />

      <TextPanel>
        <TwoColumns
          left={
            <>
              <p className={bodyTextSup2}>Refining</p>
              <p className={`${bodyText4} mb-4`}>Look at the top 3 cards of your deck, keep 1, place the others on the bottom.</p>

              <p className={bodyTextSup2}>Passive Ability</p>
              <p className={`${bodyText4} mb-4`}>A permanent ability on your Pokémon mat that is always active.</p>

              <p className={bodyTextSup2}>Typing</p>
              <p className={bodyText4}>The interaction between attack and defense types:</p>
              <Bullets items={["Enhanced (+2)", "Weakened (-2)", "Neutral"]} />
            </>
          }
          right={
            <>
              <p className={bodyTextSup2}>Stats</p>
              <p className={bodyText4}>Stats enhance or reduce bonus damage only using threshold values.</p>
              <Bullets items={["Atk ↔ Def", "Sp Atk ↔ Sp Def"]} />

              <p className={bodyTextSup2}>Currencies</p>
              <Bullets
                items={[
                  "EP (Energy Points): Used for actions and setup",
                  "AP (Ability Points): Used for attacks and defenses",
                  "HP (Hit Points): Your health",
                ]}
              />

              <p className={bodyTextSup2}>Tokens</p>
              <p className={`${bodyText4} mb-4`}>Tokens are one time use effects that are applied during your upkeep phase.</p>
            </>
          }
        />
      </TextPanel>
    </>
  );
}

// ---------------------------------------------------------------------------
// Combined tabs: each one shows two of the old sections, one after the other.
// ---------------------------------------------------------------------------
function StartingTheGame() {
  return (
    <>
      <Mechanics />
      <Values />
    </>
  );
}

function CardsAndMats() {
  return (
    <>
      <Decks />
      <Mats />
    </>
  );
}

function StatsAndLeveling() {
  return (
    <>
      <Stats />
      <Leveling />
    </>
  );
}

function AttackingAndDefending() {
  return (
    <>
      <Attacking />
      <Defending />
    </>
  );
}

// ---------------------------------------------------------------------------
// The list of tabs. App.jsx uses it for the buttons, main.jsx uses it for the routes.
// path = the end of the URL, e.g. /home/overview
// ---------------------------------------------------------------------------
export const tabs = [
  { path: "overview", label: "Game Overview", element: <Overview /> },
  { path: "starting", label: "Starting the Game", element: <StartingTheGame /> },
  { path: "cards-and-mats", label: "Cards and Mats", element: <CardsAndMats /> },
  { path: "ep", label: "Energy and Ability Points", element: <EnergyPoints /> },
  { path: "turns", label: "Turn Structure", element: <Turns /> },
  { path: "stats", label: "Stats and Leveling", element: <StatsAndLeveling /> },
  { path: "combat", label: "Attacking and Defending", element: <AttackingAndDefending /> },
  { path: "tokens", label: "Tokens", element: <Tokens /> },
  { path: "status", label: "Status Effects", element: <StatusEffects /> },
  { path: "glossary", label: "Glossary", element: <Glossary /> },
];
