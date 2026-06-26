import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { User } from "../api/types";
import { getUser } from "../api/getUser";
import { setDefaults, setUser } from "../shared/embed";
import {
	EXTRA_GAMEMODE_EMOTES,
	EXTRA_GAMEMODES,
	GAMEMODE_EMOTES,
	GAMEMODES,
} from "../types";

export default {
	data: new SlashCommandBuilder()
		.setName("stdev-stats")
		.setDescription("Get the current pp stats about a given user")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		])
		.addStringOption((option) =>
			option
				.setName("user")
				.setDescription("The username or ID of the player")
				.setRequired(true),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const user = interaction.options.getString("user", true);

		const apiUser: User = await getUser(user);

		const embed = setUser(
			setDefaults(new EmbedBuilder(), interaction.commandName),
			apiUser,
		);

		embed.addFields(
			{
				name: "Modes",
				value: GAMEMODES.map(
					(mode) =>
						`<:${mode}:${GAMEMODE_EMOTES[mode]}> ${apiUser.ranks[mode].pp} pp **(#${apiUser.ranks[mode].rank})**`,
				).join("\n"),
				inline: false,
			},
			{
				name: "Multimode",
				value: EXTRA_GAMEMODES.map(
					(mode) =>
						`<:${mode}:${EXTRA_GAMEMODE_EMOTES[mode]}> ${apiUser.ranks[mode].pp} pp **(#${apiUser.ranks[mode].rank})**`,
				).join("\n"),
				inline: false,
			},
		);

		await interaction.reply({ embeds: [embed] });
	},
};
