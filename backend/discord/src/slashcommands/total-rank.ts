import {
	ApplicationIntegrationType,
	ChatInputCommandInteraction,
	EmbedBuilder,
	InteractionContextType,
	SlashCommandBuilder,
} from "discord.js";
import { getRank } from "../api/getRank";
import { setDefaults, setUser } from "../shared/embed";

export default {
	data: new SlashCommandBuilder()
		.setName("total-rank")
		.setDescription("Calculate what rank you would be with a given tpp value")
		.setIntegrationTypes([
			ApplicationIntegrationType.UserInstall,
			ApplicationIntegrationType.GuildInstall,
		])
		.setContexts([
			InteractionContextType.Guild,
			InteractionContextType.BotDM,
			InteractionContextType.PrivateChannel,
		])
		.addIntegerOption((option) =>
			option.setName("tpp").setDescription("Total pp").setRequired(true),
		),

	async execute(interaction: ChatInputCommandInteraction) {
		const tpp = interaction.options.getInteger("tpp", true);

		const apiUser = await getRank("tpp", tpp);

		const embed = setUser(
			setDefaults(new EmbedBuilder(), interaction.commandName),
			apiUser,
		);

		embed.setDescription(
			`With **${tpp}tpp**, your rank on the total pp leaderboards would be **#${apiUser.ranks.tpp.rank}**, currently held by **${apiUser.details.username}** with **${apiUser.ranks.tpp.pp.toFixed()}tpp**`,
		);

		await interaction.reply({ embeds: [embed] });
	},
};
