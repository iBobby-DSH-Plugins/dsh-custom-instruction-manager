import type { ReactElement } from 'react';
import type { HubKey } from './locales.ts';
import type { CardShell } from './settings-form.ts';
interface PluginSettingsCardProps {
    t: (key: HubKey) => string;
    state: CardShell;
    onSave: () => void;
    onDiscard: () => void;
    children?: ReactElement | ReactElement[];
}
/** The host already supplies the plugin title, version and lifecycle controls. */
export declare function PluginSettingsCard({ state, t, children, onSave, onDiscard }: PluginSettingsCardProps): ReactElement | null;
/** Fields every staged control shares: copy, draft text, override state and actions. */
export interface FieldBaseProps {
    label: string;
    hint: string;
    overriddenLabel: string;
    resetLabel: string;
    disabled: boolean;
    /** Draft text; '' means the field inherits its default. */
    text: string;
    overridden: boolean;
    onEdit: (text: string) => void;
    onReset: () => void;
}
/** Props the shared field head needs: identity, override badge and reset. */
export interface FieldShellProps {
    /** Control id for the label's htmlFor; omitted when the head labels no control. */
    id?: string;
    label: string;
    overridden: boolean;
    overriddenLabel: string;
    resetLabel: string;
    disabled: boolean;
    onReset: () => void;
}
/**
 * The head row every staged field shares: the label (plain text when the
 * control has no id) plus the overridden badge and its reset button.
 */
export declare function FieldShell(props: FieldShellProps): ReactElement;
/**
 * A compact sliding switch for a display preference.
 * An empty text value means the field inherits its default; the switch still
 * reflects the effective default and becomes an explicit override on click.
 */
export type SwitchFieldProps = FieldBaseProps;
export declare function SwitchField(props: SwitchFieldProps): ReactElement;
/** One staged color field: a native color picker plus the hex draft text. */
export interface ColorFieldProps extends FieldBaseProps {
    id: string;
    inheritLabel: string;
    /** The default color the picker shows while inheriting (per-field). */
    defaultColor: string;
}
export declare function ColorField(props: ColorFieldProps): ReactElement;
/**
 * One staged secret field: a password input that never echoes the stored
 * value. Shows a "set" state via the overridden badge; Reset unsets it.
 */
export interface SecretFieldProps extends FieldBaseProps {
    id: string;
    /** Placeholder shown while empty (never the stored token). */
    placeholder: string;
    invalid?: boolean;
}
export declare function SecretField(props: SecretFieldProps): ReactElement;
/** One staged numeric field: a numeric draft text input with inherit/reset semantics. */
export interface NumberFieldProps extends FieldBaseProps {
    id: string;
    /** Placeholder shown while the field inherits its default. */
    inheritLabel: string;
    invalid?: boolean;
}
export declare function NumberField(props: NumberFieldProps): ReactElement;
export {};
//# sourceMappingURL=settings-card.d.ts.map